import { createClient } from "https://esm.sh/@supabase/supabase-js";

const supabaseUrl = "https://yrkfxbqkndkrhpjihrot.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlya2Z4YnFrbmRrcmhwamlocm90Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4NjIyODQsImV4cCI6MjA5MzQzODI4NH0.VPx4DVJKg5ZTH99ZOOO6uXTd1kkrJn_QAFmOlD9FBzk";

const supabase = createClient(
    supabaseUrl,
    supabaseKey
);

// REGISTER
window.register = async () => {

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const { error } =
        await supabase.auth.signUp({
            email,
            password
        });

    if(error){
        alert(error.message);
    }else{
        alert("Registrasi berhasil.");
        location.href="login.html";
    }
};

// LOGIN
window.login = async () => {

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const { error } =
        await supabase.auth.signInWithPassword({
            email,
            password
        });

    if(error){
        alert(error.message);
    }else{
        location.href="dashboard.html";
    }
};

// LOGOUT
window.logout = async () => {

    await supabase.auth.signOut();

    location.href="login.html";
};