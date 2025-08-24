import { Router } from 'express';
import agendaController from '../controllers/AgendaController';
import loginRequared from '../middlewares/loginRequired';

const router = new Router();

router.get('/', agendaController.index);

router.post('/',loginRequared,agendaController.store);
router.get('/:id', loginRequared,agendaController.show);
router.put('/:id', loginRequared,agendaController.update);
router.delete('/:id', loginRequared,agendaController.delete);



export default router;
