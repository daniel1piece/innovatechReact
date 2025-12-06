const AvatarUsuario = ({urlImage, name}) => {
    return (
        <img src={urlImage} alt={name} className="w-10" />
    )
};

export default AvatarUsuario;