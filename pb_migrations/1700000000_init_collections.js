migrate((app) => {
  const ensureBase = (id, name, fields = []) => {
    try { return app.findCollectionByNameOrId(name); } catch (_) {}
    const col = new Collection({
      id,
      name,
      type: "base",
      listRule: "@request.auth.id != ''",
      viewRule: "@request.auth.id != ''",
      createRule: "@request.auth.id != ''",
      updateRule: "@request.auth.id != ''",
      deleteRule: "@request.auth.id != ''",
    });
    for (const f of fields) col.fields.add(f);
    app.save(col);
    return col;
  };

  ensureBase("pbc_32799029", "titulos", [
    new TextField({ name: "titulo", required: true, max: 300 }),
    new TextField({ name: "titulo_original", max: 300 }),
    new TextField({ name: "tipo", max: 50 }),
    new NumberField({ name: "ano" }),
    new TextField({ name: "sinopse", max: 5000 }),
    new TextField({ name: "estado", max: 50 }),
    new TextField({ name: "tmdb_id", max: 50 }),
    new TextField({ name: "imdb_id", max: 50 })
  ]);

  ensureBase("pbc_exemplares01", "exemplares", [
    new TextField({ name: "titulo", max: 300 }),
    new TextField({ name: "codigo_barras", max: 100 }),
    new TextField({ name: "localizacao", max: 200 }),
    new TextField({ name: "estado", max: 50 }),
    new TextField({ name: "notas", max: 2000 })
  ]);

  for (const n of ["pessoas", "creditos", "temporadas", "episodios", "titulos_alternativos", "colecoes", "streams", "fontes_externas", "titulos_versoes", "sync_jobs", "audit_log", "app_settings", "historico_emprestimos", "formatos_fisicos", "tipos_edicao", "estados"]) {
    ensureBase("pbc_" + n.padEnd(11, "0").slice(0, 11), n, [
      new TextField({ name: "nome", max: 300 }),
      new TextField({ name: "chave", max: 100 }),
      new TextField({ name: "valor", max: 2000 }),
      new TextField({ name: "estado", max: 50 })
    ]);
  }
}, (_app) => {});
