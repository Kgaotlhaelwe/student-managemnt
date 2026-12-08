const express = require('express');
const controller = require('../controllers/studentController');
const routingTable = require('./routingTable');
const actionFilter = require('../middleware/actionFilter');
const router = express.Router();
// PA0304 and PA0305: choose either routing approach, not both
const routes = process.env.ROUTING_MODE === 'table'
    ? routingTable
    : Object.values(controller).filter(action => action.route)
        .map(action => ({...action.route, action}));
// PA0306: apply action filter; PA0308: register friendly URLs
routes.forEach(({method,path,action}) => {
    router[method](path,actionFilter(action));
});
module.exports = router;
