import './App.css';
import AddTasks from './AddTasks';
import FilterTasks from './FilterTasks';
import Tasks from './Tasks';

function App() {
  return (
    <div className="App" style={{ 
      maxWidth: '800px', 
      margin: '0 auto', 
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1>Redux Todo List</h1>
      <AddTasks />
      <FilterTasks />
      <Tasks />
    </div>
  );
}

export default App;