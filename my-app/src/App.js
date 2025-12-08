import './App.css';

function App() {
  const fruits =  ["Apple", "Mango", "Banana", "Orange", "Pineapple"];
  return (
    <div className='fruits-cont'>
      <h2>Fruits Name</h2>
      <ul>
        {fruits.map((fruit, index) =>(
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
