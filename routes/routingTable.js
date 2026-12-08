// PA0304: conventional routing table
const controller = require('../controllers/studentController');
module.exports = [
    {method:'get',path:'/',action:controller.index},
    {method:'get',path:'/add',action:controller.create},
    {method:'post',path:'/add',action:controller.store},
    {method:'get',path:'/details/:id',action:controller.details},
    {method:'get',path:'/edit/:id',action:controller.edit},
    {method:'post',path:'/edit/:id',action:controller.update},
    {method:'post',path:'/delete/:id',action:controller.remove}
];
