import './ProductList.css';

export function ProductList(props){

    return (
    <>
        <h2> Products List</h2>
        <div className="List">{props.children}</div>
    </>
    );
}