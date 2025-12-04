import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';


const initialDataForm = {
  author: "",
  title: "",
  description: "",
  draft: false,
}

function App() {

  const [dataForm, setDataForm] = useState(initialDataForm);
  const [posts, setPosts] = useState([]);

  function UpdateForm(event) {
    const key = event.target.name;
    const input = event.target.type;
    const newValue = {
      ...dataForm, [key]: input === "checkbox" ? event.target.checked : event.target.value
    }
    setDataForm(newValue)
  }

  function handleSubmit(event) {
    event.preventDefault();
    setPosts([...posts, dataForm]);
    setDataForm(initialDataForm);
  }

  return (

    <>
      <main>
        <h1 className="text-center">Blog</h1>
        <div className="container">

          {posts.length === 0 && <p>Al momento non ci sono post.</p>}
          <div className="col-md-3">
            {posts.map((element, index) => {
              const classCard = element.draft ? "text-bg-success" : "text-bg-danger";
              return (
                <div key={index} className={`card ${classCard}`}>
                  <div className="card-body">
                    <h5 className="card-title">{element.title}</h5>
                    <h6 className="card-subtitle mb-2 text-body-secondary">{element.author}</h6>
                    <p className="card-text">{element.description}</p>
                  </div>
                </div>
              )
            }
            )}
          </div>
          <form className="row g-3 mt-3" onSubmit={handleSubmit}>
            <h2>Aggiungi post:</h2>
            <div className="col-md-4">
              <label htmlFor="author" className="form-label">Autore del post:</label>
              <input type="text" className="form-control" id="author" name="author" value={dataForm.author} onChange={UpdateForm} />
            </div>
            <div className="col-md-8">
              <label htmlFor="title" className="form-label">Titolo del post:</label>
              <input type="text" className="form-control" id="title" name="title" value={dataForm.title} onChange={UpdateForm} />
            </div>
            <div className="col-md-12">
              <label htmlFor="description" className="form-label">Descrizione del post:</label>
              <textarea className="form-control" id="description" rows="3" name="description" value={dataForm.description} onChange={UpdateForm}></textarea>
            </div>
            <div className="col-md-3">
              <div className="form-check">
                <input type='checkbox' className="form-check-input" id="draft" name="draft" checked={dataForm.draft} onChange={UpdateForm} />
                <label htmlFor="draft" className="form-check-label me-3">Vuoi pubblicare adesso?</label>
              </div>
            </div>
            <div className="col-md-9">
              <button type="submit" className='btn btn-primary'>Aggiungi</button>
            </div>
          </form>
        </div >
      </main >
    </>
  )
}

export default App
