import { Urlap } from './components/Urlap';
import { UrlapProvider } from './contexts/UrlapContext';
import './App.css';
import { TodoProvider } from './contexts/TodoContext';
import Todo from './components/Todo';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Todo</h1>
      </header>
      <article>
        <TodoProvider>
          <UrlapProvider>
            <Urlap />
            <Todo />
          </UrlapProvider>
        </TodoProvider>
      </article>
    </div>
  );
}

export default App;
