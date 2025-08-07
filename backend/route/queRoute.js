let express = require('express');
let router=express.Router();
let ctrl=require('../controller/queController');

router.post('/',ctrl.addque);
router.get('/',ctrl.getque);
router.delete('/:id',ctrl.deleteque);
router.put('/:id',ctrl.updateque);

module.exports=router;