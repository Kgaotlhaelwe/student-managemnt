// PA0301, PA0307: controller actions responding to user requests
const students = require('../models/studentModel');
let nextId = 2;
function find(req) { return students.find(s => s.id === Number(req.params.id)); }
function fields(body) { return Object.fromEntries(['name','email','course'].map(k => [k, String(body?.[k] || '').trim()])); }
exports.index = function index(req,res) { res.render('index',{students}); };
exports.create = function create(req,res) { res.render('create'); };
exports.store = function store(req,res) {
    const data = fields(req.body);
    if (!Object.values(data).every(Boolean)) return res.status(400).send('All fields are required');
    students.push({id:nextId++, ...data});
    res.redirect('/students');
};
exports.details = function details(req,res) {
    const student = find(req);
    if (!student) return res.status(404).send('Student not found');
    res.render('details',{student});
};
exports.edit = function edit(req,res) {
    const student = find(req);
    if (!student) return res.status(404).send('Student not found');
    res.render('edit',{student});
};
exports.update = function update(req,res) {
    const student = find(req);
    if (!student) return res.status(404).send('Student not found');
    const data = fields(req.body);
    if (!Object.values(data).every(Boolean)) return res.status(400).send('All fields are required');
    Object.assign(student,data);
    res.redirect('/students');
};
exports.remove = function remove(req,res) {
    const student = find(req);
    if (!student) return res.status(404).send('Student not found');
    students.splice(students.indexOf(student),1);
    res.redirect('/students');
};
// PA0305: custom attribute-style routing metadata (not native Express attributes)
exports.index.route = {method:'get',path:'/'};
exports.create.route = {method:'get',path:'/add'};
exports.store.route = {method:'post',path:'/add'};
exports.details.route = {method:'get',path:'/details/:id'};
exports.edit.route = {method:'get',path:'/edit/:id'};
exports.update.route = {method:'post',path:'/edit/:id'};
exports.remove.route = {method:'post',path:'/delete/:id'};
