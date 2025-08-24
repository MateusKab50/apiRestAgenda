import Agenda from '../models/Agenda';

class AgendaController{
  
  async index(req, res){

    try {
      const agenda = await Agenda.findAll({
        attributes: ['id', 'nome', 'sobrenome', 'email', 'telefone', 'cpf'],
        order: [['id', 'DESC']],
      });


      return res.json(agenda);
    }catch(e){
      console.log(e);
      return res.json(null);
    }

  }
  async store(req, res){

    try {
      const agenda = await Agenda.create(req.body);
      return res.json(agenda);
    } catch (e) {
      console.log(e);
      return res.status(400).json({
        errors: e.errors.map((err) => err.message)
      });
    }

  }

  async update(req, res) {
    try {
      const { id } = req.params;
      if(!id) return res.status(400).json({
        errors: ['Faltando ID']
      });

      const agenda = await Agenda.findByPk(id);
      if(!agenda) return res.status(400).json({
        errors: ['ID não existe']
      });

      const agendaAtualizado = await agenda.update(req.body);
      return res.json(agendaAtualizado);
    } catch (e) {
      return res.status(400).json({
        errors: e.errors.map((err) => err.message)
      });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      if(!id) return res.status(400).json({
        errors: ['Faltando ID']
      });

      const agenda = await Agenda.findByPk(id, {
        attributes: ['id', 'nome', 'sobrenome', 'email', 'telefone', 'cpf'],
      });
      if(!agenda) return res.status(400).json({
        errors: ['ID não existe']
      });

      return res.json(agenda);
    } catch (e) {
      return res.status(400).json({
        errors: e.errors.map((err) => err.message)
      });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      if(!id) return res.status(400).json({
        errors: ['Faltando ID']
      });

      const agenda = await Agenda.findByPk(id);
      if(!agenda) return res.status(400).json({
        errors: ['ID não existe']
      });

      await agenda.destroy();
      return res.json({
        apagado: true
      });
    } catch (e) {
      return res.status(400).json({
        errors: e.errors.map((err) => err.message)
      });
    }
  }



}

export default new AgendaController();
