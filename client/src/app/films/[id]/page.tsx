interface Props{
    params: Promise<{id: string}>
}

export default async function FilmPage({params}:Props){
    const {id} = await params

    return (
        <></>
    )
}