import { useState } from 'react'
import ProfileCard from './components/ProfileCard.jsx'
import students from './data/students.js'

function App() {
  const [search, setSearch] = useState('')
  const [filterKelas, setFilterKelas] = useState('Semua')

  const kelasList = ['Semua', ...new Set(students.map(s => s.class))]

  const filteredStudents = students.filter(s => {
    const matchNama = s.name.toLowerCase().includes(search.toLowerCase())
    const matchKelas = filterKelas === 'Semua' || s.class === filterKelas
    return matchNama && matchKelas
  })

  return (
    <div className="app">
      <header className="header">
        <h1>Buku Tahunan Siswa</h1>
        <p>XII Rekayasa Perangkat Lunak</p>
      </header>

      <div className="filters">
        <input
          type="text"
          placeholder="Cari nama siswa..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="search-input"
        />
        <select
          value={filterKelas}
          onChange={e => setFilterKelas(e.target.value)}
          className="class-select"
        >
          {kelasList.map(k => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
      </div>

      <div className="card-grid">
        {filteredStudents.length > 0 ? (
          filteredStudents.map(siswa => (
            <ProfileCard key={siswa.id} student={siswa} />
          ))
        ) : (
          <p className="empty">Tidak ada siswa yang ditemukan.</p>
        )}
      </div>
    </div>
  )
}

export default App
