function Biryani(props)
{
    return(
        <>
        <h1>Biryani</h1>
        <div style={{display:"flex" ,gap:"30px"}}>
        <p>
            {props.name} is not just a dish—it’s a celebration of flavours, traditions, and emotions that bring food lovers together across India.<br/> 
            Each spoonful tells a story of its region, offering a perfect blendof fragrant rice, tender meat or vegetables, and bold spices {props.k}.</p>
        </div>
        </>
    );
}
export default Biryani;