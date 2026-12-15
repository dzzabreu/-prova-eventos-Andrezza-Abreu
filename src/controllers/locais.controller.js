// CONTROLLER de Local (API JSON). listar -> 200 json; criar -> 201 json.
// Lembre de dar bind nos métodos no construtor e de usar try/catch -> next(e).
export class LocaisController {
  // TODO: listar(req,res,next), criar(req,res,next).
  constructor(service) {
    this.service = service;

    for (const m of ["listar", "criar"]) this[m] = this[m].bind(this);
  }

  async listar(req, res, next) {
    try { res.status(200).json(await this.service.listar()); } catch (e) {
      next(e);
    }
  }
  
  async criar(req, res, next) {
    try {
      res.status(201).json(await
        this.service.criar(req.body));
    } catch (e) { next(e); }
  }

}

