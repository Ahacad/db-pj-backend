const users = require('./users');
const posts = require('./posts');
const episodes = require('./episodes');

const mountRoutes = (app) => {
  app.use('/users', users);
  app.use('/posts', posts);
  app.use('/api', episodes);
};

module.exports = mountRoutes;
