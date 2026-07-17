import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Users() {
  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Header />

        <div className="container-fluid p-4">

          <h2>User List</h2>

          <table className="table table-bordered table-striped mt-3">

            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>1</td>
                <td>Poonam</td>
                <td>poonam@gmail.com</td>
                <td>
                  <button className="btn btn-warning btn-sm me-2">
                    Edit
                  </button>

                  <button className="btn btn-danger btn-sm">
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Users;