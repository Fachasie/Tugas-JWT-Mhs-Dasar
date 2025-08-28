const pool = require('../config/db');

module.exports = {
    // GET /api/nilai
    getAll: async (req, res, next) => {
        try {
        const [rows] = await pool.execute(
        `SELECT nilai.id AS nilai_id, mahasiswa.nama AS nama_mahasiswa, mata_kuliah.title AS nama_mata_kuliah,
        nilai.indeks, nilai.skor, nilai.createdAT, nilai.updatedAT
        FROM nilai
        LEFT JOIN mahasiswa ON nilai.mahasiswaId = mahasiswa.id
        LEFT JOIN mata_kuliah ON nilai.matkulId = mata_kuliah.id` // join untuk menampilkan nama mahasiswa dan mata kuliah terkait
);
            res.json(rows);
        } catch (err) { next(err); }
    },

    // GET /api/nilai/:id
    getById: async (req, res, next) => {
        try {
            const id = parseInt(req.params.id, 10);
            const [rows] = await pool.execute('SELECT * FROM nilai WHERE id = ?', [id]);
            if (rows.length === 0) return res.status(404).json({ message: 'Nilai tidak ditemukan' });
            res.json(rows[0]);
        } catch (err) { next(err); }
    },

    // POST /api/nilai (protected)
    create: async (req, res, next) => {
        try {
            const { mahasiswaId, matkulId, nilai } = req.body;
            const userId = req.user ? req.user.id : null; // siapa yang membuat (opsional)

            let indeks = null;
            if (nilai !== undefined && nilai !== null) {
                if (nilai >= 85) indeks = 'A';
                else if (nilai >= 70) indeks = 'B';
                else if (nilai >= 55) indeks = 'C';
                else if (nilai >= 40) indeks = 'D';
                else indeks = 'E';
            }
            const [result] = await pool.execute(
                'INSERT INTO nilai (mahasiswaId, matkulId, skor, userId, indeks) VALUES (?, ?, ?, ?, ?)',
                [mahasiswaId, matkulId, nilai, userId, indeks]
            );
            res.status(201).json({ id: result.insertId, mahasiswaId, matkulId, skor: nilai || null , indeks });
        } catch (err) { next(err); }
    },

    // PUT /api/nilai/:id (protected)
    update: async (req, res, next) => {
        try {
            const id = parseInt(req.params.id, 10);
            const { mahasiswaId, matkulId, nilai } = req.body;
            let indeks = null;
            if (nilai !== undefined && nilai !== null) {
                if (nilai >= 85) indeks = 'A';
                else if (nilai >= 70) indeks = 'B';
                else if (nilai >= 55) indeks = 'C';
                else if (nilai >= 40) indeks = 'D';
                else indeks = 'E';
            }
            // build dynamic update (simple)
            const fields = [];
            const values = [];
            if (mahasiswaId !== undefined) { fields.push('mahasiswaId = ?'); values.push(mahasiswaId); }
            if (matkulId !== undefined) { fields.push('matkulId = ?'); values.push(matkulId); }
            if (nilai !== undefined) { fields.push('nilai = ?'); values.push(nilai); }
            if (indeks !== null) { fields.push('indeks = ?'); values.push(indeks); }
            if (fields.length === 0) return res.status(400).json({ message: 'Nothing to update' });

            values.push(id);
            const sql = `UPDATE nilai SET ${fields.join(', ')} WHERE id = ?`;
            const [result] = await pool.execute(sql, values);

            if (result.affectedRows === 0) return res.status(404).json({ message: 'Nilai tidak ditemukan' });
            res.json({ message: 'Nilai diperbarui' });
        } catch (err) { next(err); }
    },

    // DELETE /api/nilai/:id (protected)
    remove: async (req, res, next) => {
        try {
            const id = parseInt(req.params.id, 10);
            const [result] = await pool.execute('DELETE FROM nilai WHERE id = ?', [id]);
            if (result.affectedRows === 0) return res.status(404).json({ message: 'Nilai tidak ditemukan' });
            res.json({ message: 'Nilai dihapus' });
        } catch (err) { next(err); }
    }
};