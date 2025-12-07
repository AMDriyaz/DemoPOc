export default function ListExample()
{
    const items =['apple','banana','cherry']

    return(
        <>
        <h1>list example</h1>
        <ul>
            {items.map((item,index)=> <li key={index}>{item}</li>)}
        </ul>
        </>
    );
}