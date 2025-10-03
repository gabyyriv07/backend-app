import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import {Location} from './components/Location';



function App() {
  return (
    <BrowserRouter>
       <Routes>
          <Route path='/'element={<Location></Location>}> </Route>
       </Routes>
    </BrowserRouter>
  )
}

export default App;
