function AdminLogin() {
  return (
    <div>
        <h1>Login Admin</h1>
        <form action="">
            <input type="text" placeholder="Email" name="email"/>
            <input type="password" placeholder="Password" />
            <button type="submit">Login</button>
        </form>
    </div>
  );
}
export default AdminLogin;