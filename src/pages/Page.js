import { useEffect, useState } from "react";
import ProductPage from "../components/ProductPage";

const styles = {
    page : {
        padding: 20,
        margin: '10px 5px 5px 5px',
        fontSize: 40,
        borderRadius: 20,
        cursor : 'pointer'
    },
    pageSelected : {
        background : 'black',
        color: 'white'
    }
}

const totalContentInPage = 15;

const Page = () => {

    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(10);

    const fetchProduct = async () => {
        const res = await fetch(`https://dummyjson.com/products?limit=${totalContentInPage}&skip=${page * totalContentInPage - totalContentInPage}`)
        const data = await res.json();

        if(data && data.products){
            setProducts(data.products)
        }
        if(data && data.total) {
            setTotalPage(Math.ceil(data.total / totalContentInPage));
        }
    };

    const handlePageChange = (i) => {
        if(i > totalPage)
            setPage(1)
        else if(i < 0)
            setPage(totalPage)
        else
            setPage(i);
    }
    
    useEffect( ()=> {
        fetchProduct(); 
    },[page])

    return (<div>
        <ProductPage products={products}/>
        {products.length > 0 && <div style={{marginTop : 50}}>
            <span style={styles.page} onClick={() => handlePageChange(page - 1)}>⏮️</span>
            {[...Array(totalPage)].map( (_,i) => { 
                return <span key={i} onClick={() => handlePageChange(i+1)} style={i+1 === page ? {...styles.pageSelected, ...styles.page} : styles.page}> {i+1}</span>
            })}
            <span style={styles.page} onClick={() => handlePageChange(page + 1)}>⏩</span>
        </div>}
    </div>)
    
}

export default Page;