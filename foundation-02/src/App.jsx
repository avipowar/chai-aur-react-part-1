import "./index.css";
const shows = [
  {
    id: 1,
    title: "The Component Returns",
    time: "10:00 AM",
    hall: "Hall A",
  },
  {
    id: 2,
    title: "Attack of the Re-render",
    time: "12:30 PM",
    hall: "Hall B",
  },
  {
    id: 3,
    title: "Virtual DOM Nights",
    time: "04:00 PM",
    hall: "Hall C",
  },
];

function App() {
  return (
    <div>
      <h1>hello</h1>
      <section className="div-1">
        {
          shows.map((show)=>(
            <div>
              <h2>{show.title}</h2>
               <p>{show.time}</p>
               <p>{show.hall}</p>
            </div>
          ))
        }
      </section>
    </div>
  )
}

export default App
