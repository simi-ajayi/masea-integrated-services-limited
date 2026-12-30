function Photo({ photo, sizes = '100vw', eager, ...props }) {
  return (
    <img
      src={photo.large}
      srcSet={`${photo.small} 1000w, ${photo.large} 2000w`}
      sizes={sizes}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      {...props}
    />
  );
}

export default Photo;
