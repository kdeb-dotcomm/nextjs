
const userDet = async( {params}: { params: Promise<{ id: string }> }) => {
    const { id } = await params
  return (
    <div>
      <h1>User Detail</h1>
      <p>This is the detail page for user {id}.</p>
    </div>
  )
}

export default userDet
