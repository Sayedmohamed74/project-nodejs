module.exports = (asyncFn) => (req, res, next) => {
  return asyncFn(req, res, next).catch((err) => next(err));
};
