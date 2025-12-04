import './App.css';

function App() {
  const fruits =  ["Apple", "Mango", "Banana", "Orange", "Pineapple"];
  return (
    <div className='fruits-cont'>
      <h2>Fruits Name</h2>
      <ul>
        {fruits.map((fruits, index) =>(
          <li key={index}>{fruits}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
