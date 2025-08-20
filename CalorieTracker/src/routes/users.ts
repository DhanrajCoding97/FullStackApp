import { Router } from 'express';
import { pool } from '../db';


const router = Router();


router.get('/', async (req, res) => {
try {
const [rows] = await pool.query('SELECT * FROM users');
res.json(rows);
} catch (err) {
res.status(500).json({ error: 'Internal Server Error' });
}
});