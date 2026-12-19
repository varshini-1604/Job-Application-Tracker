const express = require('express');
const mongoose = require('mongoose');
const controller = require('../controllers/applicationController');

const router = express.Router();

// Validate :id once for every route that uses it
router.param('id', (req, res, next, id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    return next(new Error('Invalid application id'));
  }
  next();
});

router.get('/stats', controller.getStats); // must be before '/:id'

router.route('/').get(controller.getApplications).post(controller.createApplication);

router
  .route('/:id')
  .get(controller.getApplicationById)
  .put(controller.updateApplication)
  .delete(controller.deleteApplication);

module.exports = router;