const { Router } = require('express');
const router = Router();

router.route('/users').get((req, res) => res.json('Get Users'));

module.exports = router;
