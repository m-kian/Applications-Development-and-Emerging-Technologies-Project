import Layout from "../components/Layout";

export default function SignIn() {
  return (
    <Layout>
      <div className="auth-card">
        <h1 className="text-3xl font-bold mb-6 text-center">Sign In</h1>
        <form>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button>Sign In</button>
        </form>
        <p className="mt-4 text-center">
          Don’t have an account? <a href="/signup">Sign Up</a>
        </p>
      </div>
    </Layout>
  );
}
