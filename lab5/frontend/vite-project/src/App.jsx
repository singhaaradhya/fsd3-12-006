import { useState} from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";

function App(){
  const [isLogin, setLogin] = useState(false);

  // return isLogin? <Home/> : <Login/>;

  return isLogin ? <Home setLogin ={setLogin}/>: <Login setLogin={setLogin}
/>;
}
export default App;

