import Item from "./Item";
function Lista() {

    return (
        <>
            <h2>LInha de Notebooks</h2>
              <ul> 
                <Item marca_modelo="DELL g15" ano_lancamento={2021}/>
                <Item marca_modelo="LENOVO-LOQ gamer" ano_lancamento={2023}/>
              </ul>
        </>
    )
}
export default Lista;