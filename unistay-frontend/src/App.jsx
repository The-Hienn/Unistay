import React from 'react'

function App() {
  const rooms = [
    { id: 1, name: "Phòng trọ VIP UniStay", price: "2.500.000đ", isVip: true },
    { id: 2, name: "Phòng trọ thường", price: "1.500.000đ", isVip: false }
  ]

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Hệ thống UniStay - Test Hiển Thị</h1>
      {rooms.map(room => (
        <div key={room.id} style={{ 
          border: '1px solid #ccc', 
          margin: '10px 0', 
          padding: '10px',
          backgroundColor: room.isVip ? '#fff4e6' : '#fff' 
        }}>
          <h3>{room.name} {room.isVip && <span style={{color: 'orange'}}>(VIP - 482k)</span>}</h3>
          <p>Giá: {room.price}</p>
        </div>
      ))}
    </div>
  )
}

export default App