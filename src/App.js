import {react} from 'react';
import {Amplify} from 'aws-amplify';
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';


import awsExports from './aws-exports';
Amplify.configure(awsExports);

const App =() =>{
  return(

    <Authenticator>
      {({user, signOut}) =>(
        <main>
          <h1 style={{textAlign:"center", background:"yellow"}}>Welcome Dear {user.username}</h1>
          <button style={{padding:'10px', margin:'10px', alignItems:'center', color:"yellow",backgroundColor:'gray', borderRadius:'20%', border:"1px yellow solid", cursor:'pointer'}} onClick={signOut}>Sign Out</button>
        </main>
      )}

    </Authenticator>
  )
}

export default  App;