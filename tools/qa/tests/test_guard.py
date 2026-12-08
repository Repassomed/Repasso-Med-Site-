"""Testes mínimos do Repasso Guard.

Não usa pytest nem nenhuma dependência: o Guard é biblioteca padrão e os
testes seguem a mesma regra. Executar com:

    python3 -m tools.qa.tests.test_guard

Constrói o ``Context`` manualmente a partir dos fixtures em
tools/qa/fixtures/, sem precisar de um repositório git de mentira — os
fixtures já simulam «antes» (materia-base.html) e «depois» (materia-valida.html
ou materia-quebrada.html) de um PR.

Prova as duas coisas mínimas exigidas pela Issue #81:

    1. o Guard passa num exemplo válido (nenhum HARD FAIL);
    2. o Guard reprova um fixture quebrado, e reprova pelos motivos certos —
       não só «algo deu HARD FAIL em algum lugar».

Depois da auditoria independente do PR #94, este arquivo ganhou também os
dois testes adversariais do bloqueador de ESCOPO (Lei 2 endurecida — ver
``test_scope_lock_*`` abaixo). O teste do bloqueador de INTEGRIDADE DO
GUARD (um PR não pode se autocertificar) precisa de um git de verdade e
mora em ``tools/qa/tests/test_trusted_execution.py``, separado.
"""

from __future__ import annotations

import os
import sys

_HERE = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(os.path.dirname(_HERE))  # .../tools/qa -> raiz do repo é dois acima
_REPO_ROOT = os.path.dirname(_ROOT)
sys.path.insert(0, _REPO_ROOT)

from tools.qa.guard import checks
from tools.qa.guard.checks import HARD_FAIL, INFO, Context

FIXTURES = os.path.join(_REPO_ROOT, "tools", "qa", "fixtures")
# Caminho de mentira, mas dentro de MATERIA_DIR — é isso que faz _is_materia
# reconhecer o fixture como arquivo de matéria.
CAMINHO_FIXTURE = checks.MATERIA_DIR + "materia-fixture.html"


def _ler(nome: str) -> str:
    with open(os.path.join(FIXTURES, nome), encoding="utf-8") as fh:
        return fh.read()


def _added_lines(base: str, head: str) -> list[str]:
    """Aproximação simples de ``git diff -U0 --added``: linhas do head que não
    estão, literalmente, no base. Suficiente para os fixtures dos testes —
    o CLI real usa ``git diff`` de verdade (tools/qa/guard/__main__.py)."""
    base_linhas = set(base.splitlines())
    return [l for l in head.splitlines() if l not in base_linhas]


def _contexto(base_raw: str | None, head_raw: str, scope: dict | None = None) -> Context:
    added = {CAMINHO_FIXTURE: _added_lines(base_raw or "", head_raw)}
    return Context(
        repo_root=_REPO_ROOT,
        changed=[CAMINHO_FIXTURE],
        base_blob=lambda p: base_raw if p == CAMINHO_FIXTURE else None,
        head_blob=lambda p: head_raw if p == CAMINHO_FIXTURE else None,
        added_lines=added,
        scope=scope or {"arquivos": [checks.MATERIA_DIR + "**"]},
        tasks=None,
        file_exists=lambda p: False,  # fixtures não têm assets reais no repo
    )


def _rodar_tudo(ctx: Context) -> list[checks.Finding]:
    out: list[checks.Finding] = []
    out.extend(checks.check_scope(ctx))
    out.extend(checks.check_critical_files(ctx))
    out.extend(checks.check_secrets(ctx))
    out.extend(checks.check_paid_api(ctx))
    out.extend(checks.check_materias(ctx))
    out.extend(checks.check_assets_removed_outside_materia(ctx))
    out.extend(checks.check_nomenclature(ctx))
    return out


def test_valid_passes() -> None:
    base = _ler("materia-base.html")
    head = _ler("materia-valida.html")
    ctx = _contexto(base, head)
    achados = _rodar_tudo(ctx)
    duros = [f for f in achados if f.severity == HARD_FAIL]
    assert not duros, (
        "o fixture VÁLIDO não devia reprovar, mas deu HARD FAIL em: "
        + "; ".join(f"{f.check}: {f.message}" for f in duros)
    )
    # a questão nova (fxq03) tem que aparecer só como acréscimo, não como perda
    achados_por_check = {f.check for f in achados}
    assert "questoes-removidas" not in achados_por_check
    assert "ids-duplicados" not in {f.check for f in duros}
    print("OK  test_valid_passes — nenhum HARD FAIL no fixture válido.")


def test_broken_fails() -> None:
    base = _ler("materia-base.html")
    head = _ler("materia-quebrada.html")
    ctx = _contexto(base, head)
    achados = _rodar_tudo(ctx)
    duros = {f.check for f in achados if f.severity == HARD_FAIL}

    esperados = {
        "questoes-removidas",      # fxq02 e fxq02-bk sumiram
        "ids-removidos",           # os ids delas sumiram também
        "ids-duplicados",          # fxq01 repetido — NOVO, criado por este PR
        "gabarito-invalido",       # alternativa "e)" que não existe na lista
        "alternativas-duplicadas", # duas alternativas com texto idêntico
        "flashcards-removidos",    # um flashcard a menos
        "html",                    # <em> sem fechar
        "nomenclatura",            # «CAYÓ EN EXAMEN»
        "assets",                  # imagem que não existe
    }
    faltando = esperados - duros
    assert not faltando, (
        f"o fixture QUEBRADO devia reprovar por {sorted(faltando)}, mas o Guard não "
        f"sinalizou. Achados HARD FAIL obtidos: {sorted(duros)}"
    )

    # a duplicata PREEXISTENTE (fx-dup, já no base) não pode ser tratada como
    # nova: prova o princípio do delta.
    ids_dup_finding = [f for f in achados if f.check == "ids-duplicados"]
    ids_apontados = set()
    for f in ids_dup_finding:
        ids_apontados.update(f.detail.get("ids", []))
    assert "fx-dup" not in ids_apontados, (
        "fx-dup já existia no base e não foi introduzido por este PR; "
        "não devia aparecer como id duplicado NOVO."
    )
    assert "fxq01" in ids_apontados, "fxq01 é a duplicata nova e tem que aparecer."

    print(f"OK  test_broken_fails — {len(duros)} HARD FAIL, todos os {len(esperados)} esperados presentes.")
    print(f"    (fx-dup preexistente corretamente tratado como INFO, não repetido aqui.)")


def test_assets_preexistentes_nao_bloqueiam_delta() -> None:
    """Asset ausente já referenciado na base é dívida histórica, não regressão."""
    from types import SimpleNamespace

    asset = "/assets/img/legacy-ausente.webp"
    base = SimpleNamespace(assets=[asset])
    head = SimpleNamespace(assets=[asset])
    ctx = Context(
        repo_root=_REPO_ROOT,
        changed=[CAMINHO_FIXTURE],
        base_blob=lambda p: None,
        head_blob=lambda p: None,
        added_lines={},
        scope={"arquivos": [CAMINHO_FIXTURE]},
        tasks=None,
        file_exists=lambda p: False,
    )
    achados = checks._check_assets(ctx, "materia-fixture.html", base, head)
    assert not any(f.severity == HARD_FAIL for f in achados), achados
    infos = [f for f in achados if f.check == "assets"]
    assert infos and "já estavam referenciados" in infos[0].message, infos
    print("OK  test_assets_preexistentes_nao_bloqueiam_delta — dívida histórica ficou INFO.")


def test_asset_novo_ausente_continua_hard_fail() -> None:
    """Referência nova ausente continua sendo regressão objetiva e bloqueia."""
    from types import SimpleNamespace

    asset = "/assets/img/novo-ausente.webp"
    base = SimpleNamespace(assets=[])
    head = SimpleNamespace(assets=[asset])
    ctx = Context(
        repo_root=_REPO_ROOT,
        changed=[CAMINHO_FIXTURE],
        base_blob=lambda p: None,
        head_blob=lambda p: None,
        added_lines={},
        scope={"arquivos": [CAMINHO_FIXTURE]},
        tasks=None,
        file_exists=lambda p: False,
    )
    achados = checks._check_assets(ctx, "materia-fixture.html", base, head)
    duros = [f for f in achados if f.check == "assets" and f.severity == HARD_FAIL]
    assert len(duros) == 1 and asset in duros[0].detail.get("assets", []), achados
    print("OK  test_asset_novo_ausente_continua_hard_fail — regressão nova continua bloqueada.")


def test_asset_removido_pelo_pr_continua_hard_fail() -> None:
    """Se o PR toca/remove o caminho do asset, não pode alegar dívida histórica."""
    from types import SimpleNamespace

    asset = "/assets/img/removido.webp"
    caminho = "Repasso-Med-Site--main/Atual - Copia/assets/img/removido.webp"
    base = SimpleNamespace(assets=[asset])
    head = SimpleNamespace(assets=[asset])
    ctx = Context(
        repo_root=_REPO_ROOT,
        changed=[CAMINHO_FIXTURE, caminho],
        base_blob=lambda p: "existia" if p == caminho else None,
        head_blob=lambda p: None,
        added_lines={},
        scope={"arquivos": [CAMINHO_FIXTURE, caminho]},
        tasks=None,
        file_exists=lambda p: False,
    )
    achados = checks._check_assets(ctx, "materia-fixture.html", base, head)
    assert any(f.check == "assets" and f.severity == HARD_FAIL for f in achados), achados
    print("OK  test_asset_removido_pelo_pr_continua_hard_fail — remoção continua bloqueada.")


def test_asset_regressao_mascarada_como_divida_preexistente_continua_hard_fail() -> None:
    """Achado da auditoria independente (Claude 3, PR #247).

    Uma tag que ANTES apontava para um asset que existia não pode virar
    dívida antiga só por passar a apontar para o MESMO caminho já quebrado
    usado por outra tag no mesmo arquivo. O caminho aparecia 1x na base e
    passa a aparecer 2x no HEAD — a ocorrência extra é regressão nova, não
    dívida histórica, mesmo que o texto do caminho já existisse em outro
    lugar do arquivo (comparação por `set` deixava isso passar como INFO).
    """
    from types import SimpleNamespace

    quebrado_antigo = "/assets/img/broken-old.webp"  # já ausente na base
    base = SimpleNamespace(assets=[quebrado_antigo, "/assets/img/working.webp"])
    # O PR reescreve a tag que apontava pra "working.webp" (existia) para
    # apontar para o MESMO caminho já quebrado da outra tag. O arquivo
    # "working.webp" em si nunca é tocado/removido — só deixa de ser
    # referenciado, então não aparece em `ctx.changed`.
    head = SimpleNamespace(assets=[quebrado_antigo, quebrado_antigo])
    ctx = Context(
        repo_root=_REPO_ROOT,
        changed=[CAMINHO_FIXTURE],
        base_blob=lambda p: None,
        head_blob=lambda p: None,
        added_lines={},
        scope={"arquivos": [CAMINHO_FIXTURE]},
        tasks=None,
        file_exists=lambda p: False,
    )
    achados = checks._check_assets(ctx, "materia-fixture.html", base, head)
    duros = [f for f in achados if f.check == "assets" and f.severity == HARD_FAIL]
    assert duros, (
        "a ocorrência EXTRA de um caminho já quebrado na base é uma regressão nova "
        "(uma referência que funcionava foi quebrada) e tem que continuar HARD FAIL, "
        f"mas o Guard só reportou: {achados}"
    )
    assert quebrado_antigo in duros[0].detail.get("assets", []), duros
    # A primeira ocorrência (a que já existia na base) continua contabilizada
    # como dívida pré-existente — só a ocorrência a mais é que não cabe mais
    # no orçamento de dívida antiga.
    infos = [f for f in achados if f.check == "assets" and f.severity == INFO]
    assert infos and quebrado_antigo in infos[0].detail.get("assets", []), achados
    print(
        "OK  test_asset_regressao_mascarada_como_divida_preexistente_continua_hard_fail — "
        "regressão disfarçada de dívida antiga continua bloqueada."
    )


def _materia_html_com_imagem(asset_ref: str) -> str:
    return (
        "<!doctype html><html><body>\n"
        f'<img src="{asset_ref}" alt="ilustração">\n'
        '<div class="quiz-item" id="q1">pergunta</div>\n'
        "</body></html>"
    )


def test_asset_apagado_sem_html_da_materia_mudar_bloqueia() -> None:
    """Issue #256, caso DELETE.

    A PR apaga o arquivo do asset (existia na base) sem tocar em NENHUM
    `.html` de matéria. `check_materias` sozinho nunca chegaria a examinar
    essa matéria (ela não está em `ctx.changed`) — quem tem que pegar a
    quebra é `check_assets_removed_outside_materia`.
    """
    materia_path = checks.MATERIA_DIR + "dermatologia.html"
    asset_ref = "/assets/img/derma-mapa.webp"
    asset_repo_path = "Repasso-Med-Site--main/Atual - Copia/assets/img/derma-mapa.webp"
    html = _materia_html_com_imagem(asset_ref)

    ctx = Context(
        repo_root=_REPO_ROOT,
        changed=[asset_repo_path],  # só o asset foi apagado; o HTML nem aparece aqui
        base_blob=lambda p: "conteúdo-binário" if p == asset_repo_path else None,
        head_blob=lambda p: (html if p == materia_path
                             else None if p == asset_repo_path
                             else None),
        added_lines={},
        scope={"arquivos": [asset_repo_path]},
        tasks=None,
        file_exists=lambda p: False,
        all_materias=(materia_path,),
    )
    achados = checks.check_assets_removed_outside_materia(ctx)
    duros = [f for f in achados if f.severity == HARD_FAIL]
    assert duros, "asset apagado sem tocar no HTML da matéria devia continuar HARD FAIL."
    assert asset_ref in duros[0].detail.get("assets", []), duros
    print("OK  test_asset_apagado_sem_html_da_materia_mudar_bloqueia — delete detectado sem HTML mudar.")


def test_asset_renomeado_sem_html_da_materia_mudar_bloqueia() -> None:
    """Issue #256, caso RENAME.

    A PR renomeia o arquivo (caminho antigo apagado, caminho novo criado
    com outro nome) mas o HTML da matéria continua apontando para o
    caminho ANTIGO — e esse HTML não está no diff. Precisa continuar
    HARD FAIL: a referência real quebrou.
    """
    materia_path = checks.MATERIA_DIR + "dermatologia.html"
    asset_ref_antigo = "/assets/img/mapa-v1.webp"
    caminho_antigo = "Repasso-Med-Site--main/Atual - Copia/assets/img/mapa-v1.webp"
    caminho_novo = "Repasso-Med-Site--main/Atual - Copia/assets/img/mapa-v2.webp"
    html = _materia_html_com_imagem(asset_ref_antigo)  # HTML NÃO foi atualizado

    ctx = Context(
        repo_root=_REPO_ROOT,
        changed=[caminho_antigo, caminho_novo],
        base_blob=lambda p: "conteúdo-binário" if p == caminho_antigo else None,
        head_blob=lambda p: (html if p == materia_path
                             else "conteúdo-binário" if p == caminho_novo
                             else None),
        added_lines={},
        scope={"arquivos": [caminho_antigo, caminho_novo]},
        tasks=None,
        file_exists=lambda p: p == caminho_novo,
        all_materias=(materia_path,),
    )
    achados = checks.check_assets_removed_outside_materia(ctx)
    duros = [f for f in achados if f.severity == HARD_FAIL]
    assert duros, "rename sem atualizar a referência devia continuar HARD FAIL."
    assert asset_ref_antigo in duros[0].detail.get("assets", []), duros
    print("OK  test_asset_renomeado_sem_html_da_materia_mudar_bloqueia — rename detectado sem HTML mudar.")


def test_asset_movido_de_diretorio_sem_html_da_materia_mudar_bloqueia() -> None:
    """Issue #256, caso MOVE.

    A PR move o arquivo para outro diretório (caminho antigo some da árvore,
    reaparece sob um prefixo diferente); o HTML da matéria não muda e
    continua referenciando o caminho de origem.
    """
    materia_path = checks.MATERIA_DIR + "dermatologia.html"
    asset_ref_antigo = "/assets/img/mapa.webp"
    caminho_antigo = "Repasso-Med-Site--main/Atual - Copia/assets/img/mapa.webp"
    caminho_novo = "Repasso-Med-Site--main/Atual - Copia/assets/img/arquivadas/mapa.webp"
    html = _materia_html_com_imagem(asset_ref_antigo)

    ctx = Context(
        repo_root=_REPO_ROOT,
        changed=[caminho_antigo, caminho_novo],
        base_blob=lambda p: "conteúdo-binário" if p == caminho_antigo else None,
        head_blob=lambda p: (html if p == materia_path
                             else "conteúdo-binário" if p == caminho_novo
                             else None),
        added_lines={},
        scope={"arquivos": [caminho_antigo, caminho_novo]},
        tasks=None,
        file_exists=lambda p: p == caminho_novo,
        all_materias=(materia_path,),
    )
    achados = checks.check_assets_removed_outside_materia(ctx)
    duros = [f for f in achados if f.severity == HARD_FAIL]
    assert duros, "move para outro diretório sem atualizar a referência devia continuar HARD FAIL."
    assert asset_ref_antigo in duros[0].detail.get("assets", []), duros
    print("OK  test_asset_movido_de_diretorio_sem_html_da_materia_mudar_bloqueia — move detectado sem HTML mudar.")


def test_divida_historica_nao_relacionada_nao_bloqueia_sem_html_mudar() -> None:
    """Issue #256 — não pode voltar ao problema antigo.

    A matéria referencia um asset que JÁ estava ausente antes deste PR e
    que este PR não toca de forma alguma (nem o arquivo, nem o HTML). Isso
    é dívida histórica não relacionada — `check_assets_removed_outside_materia`
    não pode transformar isso em HARD FAIL, nem escanear o site inteiro
    atrás de dívida antiga: ele só reage a caminhos que SUMIRAM por causa
    deste PR (estão em `ctx.changed`).
    """
    materia_path = checks.MATERIA_DIR + "dermatologia.html"
    asset_ja_ausente = "/assets/img/legacy-nunca-existiu.webp"  # nunca esteve em ctx.changed
    html = _materia_html_com_imagem(asset_ja_ausente)

    # O PR mexe em outro arquivo qualquer, sem nenhuma relação com este asset
    # nem com esta matéria.
    outro_arquivo = "coordination/tasks.json"

    ctx = Context(
        repo_root=_REPO_ROOT,
        changed=[outro_arquivo],
        base_blob=lambda p: "{}" if p == outro_arquivo else None,
        head_blob=lambda p: (html if p == materia_path
                             else "{}" if p == outro_arquivo
                             else None),
        added_lines={},
        scope={"arquivos": [outro_arquivo]},
        tasks=None,
        file_exists=lambda p: False,
        all_materias=(materia_path,),
    )
    achados = checks.check_assets_removed_outside_materia(ctx)
    assert not achados, (
        "dívida histórica não relacionada a este PR não pode virar HARD FAIL nem "
        f"aparecer aqui de forma alguma: {achados}"
    )
    print(
        "OK  test_divida_historica_nao_relacionada_nao_bloqueia_sem_html_mudar — "
        "dívida antiga não relacionada continua sem bloquear."
    )


def test_scope_lock_body_cannot_widen() -> None:
    """Bloqueador 2, cenário 1 da auditoria do PR #94.

    Tarefa já registrada ANTES deste PR reserva só um arquivo. O corpo do
    PR declara também um segundo arquivo como «permitido» — e o PR de fato
    toca os dois. A reserva original tem que vencer: HARD FAIL tanto por
    «o corpo tentou ampliar» quanto por «arquivo fora do escopo», mesmo o
    corpo dizendo que está tudo bem.
    """
    reserva_original = ["semiologia-ii.html"]
    tasks_base = {"tarefas": [{"id": "t-exemplo", "arquivos": reserva_original}]}
    tasks_head = tasks_base  # a tarefa em si não mudou — só o corpo do PR mente

    ctx = Context(
        repo_root=_REPO_ROOT,
        changed=["semiologia-ii.html", "assets/app-core.js"],
        base_blob=lambda p: None,
        head_blob=lambda p: None,
        added_lines={},
        scope={"tarefa": "t-exemplo", "arquivos": ["semiologia-ii.html", "assets/app-core.js"]},
        tasks=tasks_head,
        tasks_base=tasks_base,
        file_exists=lambda p: False,
    )
    achados = checks.check_scope(ctx)
    duros = [f for f in achados if f.severity == HARD_FAIL]
    checks_duros = {f.check for f in duros}

    assert "escopo-ampliado" in checks_duros, (
        "o corpo do PR declarou assets/app-core.js fora da reserva original de "
        f"t-exemplo e isso não foi barrado. Achados: {[(f.check, f.message) for f in achados]}"
    )
    assert "escopo" in checks_duros, (
        "assets/app-core.js foi de fato alterado fora da reserva e isso também "
        "precisa aparecer como «arquivo fora do escopo declarado», não só como "
        "«escopo-ampliado»."
    )
    print("OK  test_scope_lock_body_cannot_widen — corpo do PR não conseguiu ampliar a reserva.")


def test_scope_lock_task_cannot_widen_itself() -> None:
    """Bloqueador 2, cenário 2 da auditoria do PR #94.

    O mesmo PR que usa a tarefa também edita a própria entrada dela em
    coordination/tasks.json, acrescentando um arquivo à lista de
    «arquivos» — tentando ampliar a própria reserva dentro do mesmo diff.
    Isso tem que ser HARD FAIL mesmo que o corpo do PR nem declare nada
    de novo.
    """
    reserva_original = ["semiologia-ii.html"]
    tasks_base = {"tarefas": [{"id": "t-exemplo", "arquivos": reserva_original}]}
    tasks_head = {"tarefas": [{"id": "t-exemplo",
                               "arquivos": ["semiologia-ii.html", "assets/app-core.js"]}]}

    ctx = Context(
        repo_root=_REPO_ROOT,
        changed=["semiologia-ii.html", "assets/app-core.js", "coordination/tasks.json"],
        base_blob=lambda p: None,
        head_blob=lambda p: None,
        added_lines={},
        scope={"tarefa": "t-exemplo"},  # corpo nem declara nada extra
        tasks=tasks_head,
        tasks_base=tasks_base,
        file_exists=lambda p: False,
    )
    achados = checks.check_scope(ctx)
    duros = [f for f in achados if f.severity == HARD_FAIL]
    checks_duros = {f.check for f in duros}

    assert "escopo-ampliado" in checks_duros, (
        "a tarefa t-exemplo ampliou a própria lista de arquivos dentro do mesmo "
        f"diff e isso não foi barrado. Achados: {[(f.check, f.message) for f in achados]}"
    )
    # a reserva usada para permitir/reprovar tem que continuar sendo a da base
    achado_ampliado = next(f for f in duros if f.check == "escopo-ampliado")
    assert achado_ampliado.detail.get("reserva_original") == reserva_original or \
        any(f.check == "escopo" for f in duros), (
        "mesmo com a tarefa ampliada no head, assets/app-core.js não devia "
        "virar permitido — a reserva da base é quem decide."
    )
    print("OK  test_scope_lock_task_cannot_widen_itself — tarefa não conseguiu se autoampliar no mesmo diff.")


def test_gabarito_enunciado_repetido_sem_falso_aviso() -> None:
    """Duas cópias sem id do mesmo enunciado já tinham letras diferentes."""
    from types import SimpleNamespace
    from tools.qa.guard.materia import Question

    def pergunta(indice: int, letra: str) -> Question:
        return Question(
            index=indice, qid=None, section="b01", is_bank=False,
            stem="Qual das frases está mal?", options=["a) primeira", "b) segunda", "d) quarta"],
            answer_letter=letra,
        )

    base = SimpleNamespace(questions=[pergunta(1, "a"), pergunta(2, "d")])
    head_inalterado = SimpleNamespace(questions=[pergunta(1, "a"), pergunta(2, "d")])
    achados = checks._check_answers("guarani.html", base, head_inalterado)
    assert not any(f.check == "gabarito-alterado" for f in achados), achados

    head_trocado = SimpleNamespace(questions=[pergunta(1, "d"), pergunta(2, "a")])
    achados = checks._check_answers("guarani.html", base, head_trocado)
    assert len([f for f in achados if f.check == "gabarito-alterado"]) == 1, achados

    head_alterado = SimpleNamespace(questions=[pergunta(1, "a"), pergunta(2, "b")])
    achados = checks._check_answers("guarani.html", base, head_alterado)
    mudancas = [f for f in achados if f.check == "gabarito-alterado"]
    assert len(mudancas) == 1, achados
    assert mudancas[0].detail["mudancas"] == [
        {"questao": "Qual das frases está mal?", "de": ["a", "d"], "para": ["a", "b"]}
    ], mudancas[0].detail
    print("OK  test_gabarito_enunciado_repetido_sem_falso_aviso — comparação por ordem das ocorrências.")


# ---------------------------------------------------------------------------
# Chave estável da questão (Question.key) — enunciado em <p> ou <div>, sem
# alternativas e sem o rótulo de proveniência.
# ---------------------------------------------------------------------------
def _item(stem_html: str, opts: list[str], correta: int = 0, tag: str | None = None,
          elemento: str = "div", explicacao: str = "porque sim") -> str:
    """Uma questão no formato de matéria. ``elemento`` é <div> (Histología I) ou <p>."""
    rotulo = f'<span class="quiz-tag {tag[0]}">{tag[1]}</span>\n      ' if tag else ""
    lis = "".join(f"<li>{chr(97 + i)}) {o}</li>" for i, o in enumerate(opts))
    letra = chr(97 + correta)
    return (
        f'<div class="quiz-item">\n'
        f'      <{elemento} class="quiz-question">{rotulo}{stem_html}</{elemento}>\n'
        f'      <ul class="options">{lis}</ul>\n'
        f'      <button class="reveal-btn" onclick="toggleAnswer(this)">Ver respuesta</button>\n'
        f'      <div class="answer">\n        <p><strong>{letra}) {opts[correta]}.</strong></p>\n'
        f'        <p>{explicacao}</p>\n      </div>\n    </div>'
    )


def _doc(*itens: str):
    from tools.qa.guard import materia
    return materia.parse("fixture.html", '<section id="b01">' + "\n".join(itens) + "</section>")


EXAMEN = ("oficial", "Basada en preguntas de examen")
VARIANTE = ("variante", "Variante")
COMPLEMENTARIA = ("variante", "Pregunta complementaria")
VF_EXAMEN = ("oficial vf", "Verdadero o falso · basada en examen")
OPCS = ["El ADN es ácido", "El núcleo no tiene carga", "El ADN es básico", "La eosina tiñe el núcleo"]
STEM = "🎨 ¿Por qué el <b>núcleo</b> se tiñe de azul-violeta (es basófilo)?"


def test_enunciado_em_p_e_em_div_sao_reconhecidos() -> None:
    for elemento in ("p", "div"):
        q = _doc(_item(STEM, OPCS, tag=EXAMEN, elemento=elemento)).questions[0]
        assert q.stem == "🎨 ¿Por qué el núcleo se tiñe de azul-violeta (es basófilo)?", (elemento, q.stem)
        assert "ADN" not in q.stem and "Basada" not in q.stem, (elemento, q.stem)
        assert len(q.options) == 4 and q.answer_letter == "a", (elemento, q.options, q.answer_letter)
    print("OK  test_enunciado_em_p_e_em_div_sao_reconhecidos — <p> continua e <div> passa a funcionar.")


def test_chave_nao_muda_ao_reordenar_alternativas() -> None:
    for elemento in ("p", "div"):
        antes = _doc(_item(STEM, OPCS, correta=0, tag=EXAMEN, elemento=elemento)).questions[0]
        reordenada = [OPCS[2], OPCS[0], OPCS[3], OPCS[1]]     # a correta passa de a) para b)
        depois = _doc(_item(STEM, reordenada, correta=1, tag=EXAMEN, elemento=elemento)).questions[0]
        assert antes.answer_letter == "a" and depois.answer_letter == "b"
        assert antes.key == depois.key, (elemento, antes.key, depois.key)
    print("OK  test_chave_nao_muda_ao_reordenar_alternativas — A/B/C/D não entra na chave.")


def test_chave_nao_muda_ao_trocar_o_rotulo_de_proveniencia() -> None:
    base = _doc(_item(STEM, OPCS, tag=EXAMEN)).questions[0]
    for novo in (VARIANTE, COMPLEMENTARIA, None):
        q = _doc(_item(STEM, OPCS, tag=novo)).questions[0]
        assert q.key == base.key and q.stem == base.stem, (novo, q.key, base.key)
    vf = _doc(_item("«La fijación es el primer paso.»", ["V", "F"], tag=VF_EXAMEN)).questions[0]
    vf2 = _doc(_item("«La fijación es el primer paso.»", ["V", "F"], tag=VARIANTE)).questions[0]
    assert vf.key == vf2.key, (vf.key, vf2.key)
    print("OK  test_chave_nao_muda_ao_trocar_o_rotulo_de_proveniencia — «Basada…»/«Variante»/V-F não entram na chave.")


def test_chave_muda_quando_o_enunciado_muda_de_verdade() -> None:
    base = _doc(_item(STEM, OPCS, tag=EXAMEN)).questions[0]
    outro = _doc(_item("🎨 ¿Por qué el <b>citoplasma</b> se tiñe de rosa (es acidófilo)?", OPCS, tag=EXAMEN)).questions[0]
    assert base.key != outro.key
    # caso clínico longo: a edição vem depois do 160.º caractere
    longo = "Paciente de 34 años, sin antecedentes, que consulta por " + "lesiones pruriginosas " * 12
    a = _doc(_item(longo + "en el codo derecho.", OPCS)).questions[0]
    b = _doc(_item(longo + "en el codo izquierdo.", OPCS)).questions[0]
    assert a.key != b.key, "edição depois do caractere 160 precisa mudar a chave"
    # e a mesma coisa segue igual
    assert a.key == _doc(_item(longo + "en el codo derecho.", list(reversed(OPCS)), correta=3)).questions[0].key
    print("OK  test_chave_muda_quando_o_enunciado_muda_de_verdade — texto clínico real ainda é detectado.")


def test_remocao_verdadeira_continua_sendo_detectada() -> None:
    q1 = _item("¿Qué es la metacromasia?", ["A", "B", "C", "D"], tag=EXAMEN)
    q2 = _item("¿Cuál es el fijador más común?", ["A", "B", "C", "D"], tag=EXAMEN)
    q3 = _item("¿Qué tinción muestra las fibras reticulares?", ["A", "B", "C", "D"], tag=VARIANTE)
    base = _doc(q1, q2, q3)

    # uma sumiu
    achados = checks._check_counts("histologia-i.html", base, _doc(q1, q3))
    assert [f.check for f in achados if f.severity == HARD_FAIL] == ["questoes-removidas"], achados

    # uma sumiu e outra nova entrou: o total não muda, mas a perda é vista
    nova = _item("¿Qué célula produce anticuerpos?", ["A", "B", "C", "D"], tag=VARIANTE)
    achados = checks._check_counts("histologia-i.html", base, _doc(q1, q3, nova))
    assert any(f.check == "questoes-removidas" for f in achados), achados

    # duas questões com o mesmo enunciado: se uma some, a contagem por chave cai
    d1 = _item("¿Qué es un comedón?", ["A", "B", "C", "D"])
    d2 = _item("¿Qué es un comedón?", ["E", "F", "G", "H"])
    achados = checks._check_counts("histologia-i.html", _doc(d1, d2), _doc(d1))
    assert any(f.check == "questoes-removidas" for f in achados), achados
    print("OK  test_remocao_verdadeira_continua_sendo_detectada — nenhum falso negativo.")


def test_rename_explicito_de_enunciado_sem_id_nao_parece_remocao() -> None:
    """Correção científica do stem pode ser declarada sem desarmar o detector."""
    antigo = _item(
        "¿Por qué el cortisol no activa masivamente el MR renal?",
        ["pouco cortisol", "sem MR", "100% ligado", "11β-HSD2"],
        correta=3, tag=COMPLEMENTARIA)
    base = _doc(antigo)
    q_antiga = base.questions[0]
    novo = _item(
        "Aunque hay mucho más cortisol, ¿qué protege al MR renal?",
        ["transcortina", "sem MR", "11β-HSD1", "11β-HSD2"],
        correta=3, tag=COMPLEMENTARIA)
    attr = f' data-guard-previous-stem-sha1="{q_antiga.stem_sha1}"'
    novo = novo.replace('<div class="quiz-item">', f'<div class="quiz-item"{attr}>', 1)
    achados = checks._check_counts("farmacologia-ii.html", base, _doc(novo))
    assert not any(f.check == "questoes-removidas" for f in achados), achados
    assert not any(f.severity == HARD_FAIL for f in achados), achados
    assert any(f.check == "enunciado-renomeado" for f in achados), achados
    print("OK  test_rename_explicito_de_enunciado_sem_id_nao_parece_remocao")


def test_rename_explicito_invalido_nao_esconde_remocao() -> None:
    antigo = _item("¿Pregunta antigua?", ["A", "B", "C", "D"], correta=1)
    base = _doc(antigo)
    novo = _item("¿Pregunta nueva?", ["A", "B", "C", "D"], correta=1)
    novo = novo.replace(
        '<div class="quiz-item">',
        '<div class="quiz-item" data-guard-previous-stem-sha1="' + ("0" * 40) + '">', 1)
    achados = checks._check_counts("materia.html", base, _doc(novo))
    duros = {f.check for f in achados if f.severity == HARD_FAIL}
    assert "rename-enunciado-invalido" in duros, achados
    assert "questoes-removidas" in duros, achados
    print("OK  test_rename_explicito_invalido_nao_esconde_remocao")


def test_rename_explicito_respeita_multiplicidade() -> None:
    """Duas cópias iguais exigem duas pontes; uma só não mascara a outra."""
    antigo = _item("¿Pregunta repetida?", ["A", "B", "C", "D"], correta=2)
    base = _doc(antigo, antigo)
    h = base.questions[0].stem_sha1
    novo = _item("¿Pregunta corrigida?", ["A", "B", "C", "D"], correta=2)
    marcado = novo.replace(
        '<div class="quiz-item">',
        f'<div class="quiz-item" data-guard-previous-stem-sha1="{h}">', 1)
    achados = checks._check_counts("materia.html", base, _doc(marcado, novo))
    assert any(f.check == "questoes-removidas" for f in achados), achados
    achados = checks._check_counts("materia.html", base, _doc(marcado, marcado))
    assert not any(f.check == "questoes-removidas" for f in achados), achados
    assert any(f.check == "enunciado-renomeado" for f in achados), achados
    print("OK  test_rename_explicito_respeita_multiplicidade")


def test_reordenar_e_rotular_nao_reprova_como_remocao() -> None:
    """O caso da Histología I: enunciado em <div>, alternativas reordenadas e rótulo trocado."""
    q1 = _item(STEM, OPCS, correta=0, tag=EXAMEN)
    q2 = _item("¿Cómo se llama el aparato que corta?", ["Criostato", "Microscopio", "Condensador", "Micrótomo"], correta=3, tag=EXAMEN)
    base = _doc(q1, q2)
    q1b = _item(STEM, [OPCS[1], OPCS[3], OPCS[0], OPCS[2]], correta=2, tag=VARIANTE)
    q2b = _item("¿Cómo se llama el aparato que corta?", ["Micrótomo", "Condensador", "Microscopio", "Criostato"], correta=0, tag=VARIANTE)
    achados = checks._check_counts("histologia-i.html", base, _doc(q2b, q1b))   # e em outra ordem
    assert not any(f.severity == HARD_FAIL for f in achados), achados
    print("OK  test_reordenar_e_rotular_nao_reprova_como_remocao — Histología I deixa de ser falso positivo.")


def _doc_banco(corpo: list[str], banco: list[str]):
    from tools.qa.guard import materia
    raw = ('<section id="b01">' + "\n".join(corpo) + "</section>"
           + '<section id="bancogeral">' + "\n".join(banco) + "</section>")
    return materia.parse("fixture.html", raw)


def test_complementar_movida_para_o_banco_e_aviso() -> None:
    """Decisão de José (#921): complementar sai do bloco e fica só no banco → aviso, não erro."""
    p = _item("¿Pregunta de examen?", ["A", "B", "C", "D"], tag=EXAMEN)
    c = _item("¿Pregunta complementaria?", ["A", "B", "C", "D"], tag=COMPLEMENTARIA)
    base = _doc_banco([p, c], [p, c])
    achados = checks._check_counts("anatomia-patologica-ii.html", base, _doc_banco([p], [p, c]))
    assert not any(f.severity == HARD_FAIL for f in achados), achados
    assert any(f.check == "questoes-movidas-para-banco" for f in achados), achados
    print("OK  test_complementar_movida_para_o_banco_e_aviso")


def test_remocao_do_banco_continua_hard_fail() -> None:
    p = _item("¿Pregunta de examen?", ["A", "B", "C", "D"], tag=EXAMEN)
    c = _item("¿Pregunta complementaria?", ["A", "B", "C", "D"], tag=COMPLEMENTARIA)
    base = _doc_banco([p, c], [p, c])
    # sumiu do bloco E do banco
    achados = checks._check_counts("m.html", base, _doc_banco([p], [p]))
    assert any(f.check == "questoes-removidas" and f.severity == HARD_FAIL for f in achados), achados
    # sumiu só do banco
    achados = checks._check_counts("m.html", base, _doc_banco([p, c], [p]))
    assert any(f.check == "questoes-removidas" and f.severity == HARD_FAIL for f in achados), achados
    # matéria sem banco: remoção do corpo continua erro
    achados = checks._check_counts("m.html", _doc(p, c), _doc(p))
    assert any(f.check == "questoes-removidas" and f.severity == HARD_FAIL for f in achados), achados
    print("OK  test_remocao_do_banco_continua_hard_fail")


def test_ponte_ja_cumprida_nao_reprova() -> None:
    """Ponte de PR anterior: a questão já está na base com o enunciado novo."""
    antigo = _item("¿Pregunta antigua?", ["A", "B", "C", "D"], correta=1)
    h = _doc(antigo).questions[0].stem_sha1
    novo = _item("¿Pregunta nueva?", ["A", "B", "C", "D"], correta=1).replace(
        '<div class="quiz-item">', f'<div class="quiz-item" data-guard-previous-stem-sha1="{h}">', 1)
    base = _doc(novo)          # o PR anterior já mesclou a troca
    achados = checks._check_counts("m.html", base, _doc(novo))
    assert not any(f.severity == HARD_FAIL for f in achados), achados
    # ponte que não casa com nada e cuja questão é nova continua inválida
    outra = _item("¿Otra nueva?", ["A", "B", "C", "D"], correta=1).replace(
        '<div class="quiz-item">', '<div class="quiz-item" data-guard-previous-stem-sha1="' + "0" * 40 + '">', 1)
    achados = checks._check_counts("m.html", base, _doc(novo, outra))
    assert any(f.check == "rename-enunciado-invalido" for f in achados), achados
    print("OK  test_ponte_ja_cumprida_nao_reprova")


def main() -> int:
    testes = [
        test_valid_passes,
        test_broken_fails,
        test_assets_preexistentes_nao_bloqueiam_delta,
        test_asset_novo_ausente_continua_hard_fail,
        test_asset_removido_pelo_pr_continua_hard_fail,
        test_asset_regressao_mascarada_como_divida_preexistente_continua_hard_fail,
        test_asset_apagado_sem_html_da_materia_mudar_bloqueia,
        test_asset_renomeado_sem_html_da_materia_mudar_bloqueia,
        test_asset_movido_de_diretorio_sem_html_da_materia_mudar_bloqueia,
        test_divida_historica_nao_relacionada_nao_bloqueia_sem_html_mudar,
        test_scope_lock_body_cannot_widen,
        test_scope_lock_task_cannot_widen_itself,
        test_gabarito_enunciado_repetido_sem_falso_aviso,
        test_enunciado_em_p_e_em_div_sao_reconhecidos,
        test_chave_nao_muda_ao_reordenar_alternativas,
        test_chave_nao_muda_ao_trocar_o_rotulo_de_proveniencia,
        test_chave_muda_quando_o_enunciado_muda_de_verdade,
        test_remocao_verdadeira_continua_sendo_detectada,
        test_rename_explicito_de_enunciado_sem_id_nao_parece_remocao,
        test_rename_explicito_invalido_nao_esconde_remocao,
        test_rename_explicito_respeita_multiplicidade,
        test_reordenar_e_rotular_nao_reprova_como_remocao,
        test_complementar_movida_para_o_banco_e_aviso,
        test_remocao_do_banco_continua_hard_fail,
        test_ponte_ja_cumprida_nao_reprova,
    ]
    falhas = 0
    for t in testes:
        try:
            t()
        except AssertionError as e:
            falhas += 1
            print(f"FALHOU  {t.__name__}: {e}")
    if falhas:
        print(f"\n{falhas}/{len(testes)} teste(s) falharam.")
        return 1
    print(f"\n{len(testes)}/{len(testes)} testes passaram.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
