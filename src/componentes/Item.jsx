import PropTypes from 'prop-types'

function Item({marca_modelo, ano_lancamento}) {
    return(
        <>
        
           <li> {marca_modelo} - {ano_lancamento}</li>
        </>
    )
}

Item.propTypes ={
    marca_modelo: PropTypes.string,
    ano_lancamento: PropTypes.number,
    

}
export default Item;