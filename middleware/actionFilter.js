// PA0302, PA0309: reusable before/after action wrapper
function actionFilter(action) {
    return async (req,res,next) => {
        console.log('BEFORE ACTION:', action.name, req.method, req.originalUrl);
        try { await action(req,res,next); }
        catch (error) { next(error); }
        finally { console.log('AFTER ACTION:', action.name, req.method, req.originalUrl); }
    };
}
module.exports = actionFilter;
