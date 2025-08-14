// Routes mapping for todos. Thin layer over controllers.
const router = require('express').Router();
const ctrl = require('../controllers/todos.controller');

router.get('/', ctrl.list);
router.get('/:id', ctrl.get);
router.post('/', ctrl.create);
router.patch('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
