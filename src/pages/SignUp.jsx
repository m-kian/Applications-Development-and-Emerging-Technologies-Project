import Layout from "../components/Layout";

export default function SignUp() {
  return (
    <Layout>
      <div className="auth-card">
        <h1 className="text-3xl font-bold mb-6 text-center">Sign Up</h1>
        <form>
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button>Sign Up</button>
        </form>
        <p className="mt-4 text-center">
          Already have an account? <a href="/signin">Sign In</a>
        </p>
      </div>
    </Layout>
  );
}
