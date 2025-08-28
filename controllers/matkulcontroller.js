const pool = require('../config/db');

module.exports = {
    // GET /api/matkul
    getAll: async (req, res, next) => {
        try {
            const [rows] = await pool.execute('SELECT * FROM mata_kuliah ORDER BY id DESC');
            res.json(rows);
        } catch (err) { next(err); }
    },

    // GET /api/matkul/:id
    getById: async (req, res, next) => {
        try {
            const id = parseInt(req.params.id, 10);
            const [rows] = await pool.execute('SELECT * FROM mata_kuliah WHERE id = ?', [id]);
            if (rows.length === 0) return res.status(404).json({ message: 'Mata Kuliah tidak ditemukan' });
            res.json(rows[0]);
        } catch (err) { next(err); }
    }, 

    // POST /api/matkul (protected)
    create: async (req, res, next) => {
        try {
            const { title } = req.body;
            const userId = req.user ? req.user.id : null; // siapa yang membuat (opsional)

            const [result] = await pool.execute(
                'INSERT INTO mata_kuliah (title, userId) VALUES (?, ?)',
                [title, userId]
            );
            res.status(201).json({ id: result.insertId, title});
        } catch (err) { next(err); }
    },

    // PUT /api/matkul/:id (protected)
    update: async (req, res, next) => {
        try {
            const id = parseInt(req.params.id, 10);
            const { title } = req.body;

            // build dynamic update (simple)
            const fields = [];
            const values = [];
            if (title !== undefined) { fields.push('nama = ?'); values.push(nama); }

            if (fields.length === 0) return res.status(400).json({ message: 'Nothing to update' });

            values.push(id);
            const sql = `UPDATE mata_kuliah SET ${fields.join(', ')} WHERE id = ?`;
            const [result] = await pool.execute(sql, values);

            if (result.affectedRows === 0) return res.status(404).json({ message: 'Mata Kuliah tidak ditemukan' });
            res.json({ message: 'Mata Kuliah diperbarui' });
        } catch (err) { next(err); }
    },

    // DELETE /api/matkul/:id (protected)
    remove: async (req, res, next) => {
        try {
            const id = parseInt(req.params.id, 10);
            const [result] = await pool.execute('DELETE FROM mata_kuliah WHERE id = ?', [id]);
            if (result.affectedRows === 0) return res.status(404).json({ message: 'Mata Kuliah tidak ditemukan' });
            res.json({ message: 'Mata Kuliah dihapus' });
        } catch (err) { next(err); }
    }
};