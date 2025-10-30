interface Iprops {
  image: string;
  className?: string;
}

const IconImg = ({ image, className = 'w-5' }: Iprops) => {
  return <img src={image} alt="IconImg" className={className} />;
};

export default IconImg;
