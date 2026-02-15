import React from "react";

const styles = {
    products : {
        display : 'grid',
        gridTemplateColumns : '1fr 1fr 1fr 1fr 1fr',
        gap : 20,
        margin : 20,
    },
    product : {
        textAlign : 'center',
        height: 250,
        padding: 20,
        borderRadius: 5,
        backgroundColor : 'grey'
    },
    image : {
        width : '100%',
        height : '92%',
        objectFit : 'fill',
        marginBottom : 3
    }
};

const ProductPage = (props) => {

    return (
        <div style={styles.products}>
            {props.products.map( (product) => 
                <div key={product.id} style={styles.product}>
                    <img style={styles.image}  src={product.images[0]} alt={product.title}></img>
                    <span>{product.title}</span>
                </div>
            )}
        </div>
    )
}

export default  ProductPage;