import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword , signInWithEmailAndPassword , signOut , GoogleAuthProvider , signInWithPopup , sendPasswordResetEmail , onAuthStateChanged , updateProfile } from "firebase/auth";

export function Authorize(){

    // Signup
    const registerUser = async(fullname,email,password)=>{

        const defaultprofileimg = "https://static.thenounproject.com/png/2014807-200.png";

        try{    

            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // console.log(user);

            await updateProfile(user,{
                displayName: fullname, 
                photoURL: defaultprofileimg
            }).then(() => {
                // Redirect to index.html 
                window.location.href = "../profile.html";
            });

            

        }catch(err){
            console.log("Error registering users : ",err);
        }

    }

    // Signin 
    const loginUser = (email,password)=>{

        signInWithEmailAndPassword(auth, email, password)
        .then(() => {

            // Redirect to index.html 
            window.location.href = "../profile.html";

        })
        .catch((err) => {
           console.log("Error logging in = ",err.message);
        });
    
    }

    // Signout 
    const logoutUser = ()=>{

        signOut(auth)
        .then(() => {
            window.location.href = "../signin.html";    
        }).catch((err) => {
            console.log("Error logging out = ",err.message);
        });

    }

    // Reset Password 
    const resetPassword = async (email,msg)=>{

        try{

            await sendPasswordResetEmail(auth, email);

            msg.textContent = "Password reset email send. Please check your inbox.";
            msg.style.color = "green";
            msg.style.fontSize = "11px";

        }catch(err){

            console.error("Error sending password reset email = ",err.message);

            msg.textContent = `Error ${err.message}`;
            msg.style.color = "red";
            msg.style.fontSize = "11px";

        }


    }

    // Google Signin
    const googleLogin = ()=>{

        const provider = new GoogleAuthProvider();

        signInWithPopup(auth, provider)
        .then(() => {

            // Redirect to index.html 
            window.location.href = "../profile.html";
            
        }).catch((err) => {
            console.log("Error logging in = ",err.message);
        });

    }

    // Auth Check
    const isLoggedIn = ()=>{

        onAuthStateChanged(auth, (userdata) => {
            if(userdata){
                return true;
            }else{
                // Redirect to index.html 
                window.location.href = "../signin.html";
            }
        });

    }

    // Get User Info
    const getUser = (callback)=>{

         onAuthStateChanged(auth, (userdata) => {
            if(userdata){
                callback(userdata);
            }
        });

    }

    return {registerUser,loginUser,logoutUser,resetPassword,googleLogin,isLoggedIn,getUser};

}