const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const auth = require('../middleware/auth');
const { lead } = require('../middleware/validate');
const a = require('../controllers/authController');
const l = require('../controllers/leadController');

const limit = max => rateLimit({ windowMs: 15 * 60 * 1000, limit: max });

router.post('/auth/login', limit(10), a.login);
router.post('/auth/logout', a.logout);
router.post('/enquiries', limit(20), lead, l.enquiry);

router.use('/leads', auth);
router.get('/leads/stats', l.stats);
router.route('/leads').get(l.list).post(lead, l.create);
router.route('/leads/:id').get(l.get).put(lead, l.update).delete(l.remove);
router.route('/leads/:id/notes').get(l.getNotes).post(l.addNote);

module.exports = router;
