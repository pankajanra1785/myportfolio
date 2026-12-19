const scene = (name: string) => `${import.meta.env.BASE_URL}scene/${name}.svg`;
const Layer = ({ name, className = '' }: { name: string; className?: string }) => <img className={`scene-layer ${className}`} src={scene(name)} alt="" decoding="async" />;

export function Scene() {
  return <div className="scene" aria-hidden="true">
    <Layer name="sky-day" className="sky-day" /><Layer name="sky-noon" className="sky-noon" /><Layer name="sky-dusk" className="sky-dusk" /><Layer name="sky-night" className="sky-night" />
    <div className="star-field"><Layer name="stars" className="star-group star-one" /><Layer name="stars" className="star-group star-two" /><Layer name="stars" className="star-group star-three" /><span className="shooting-star" /></div>
    <div className="sun-orbit"><img className="sun-glow" src={scene('sun')} alt="" /></div><div className="moon-orbit"><img src={scene('moon')} alt="" /></div>
    <div className="light-shafts" /><div className="scene-parallax parallax-clouds"><Layer name="clouds" className="clouds clouds-back" /><Layer name="clouds" className="clouds clouds-front" /></div>
    <div className="birds-layer"><img src={scene('birds')} alt="" /></div>
    <div className="scene-parallax parallax-far"><Layer name="far-hills" className="far-hills" /><Layer name="near-hills" className="near-hills" /></div>
    <div className="scene-parallax parallax-city"><Layer name="skyline-day" className="skyline-day" /><Layer name="skyline-night" className="skyline-night" /><div className="window-lights">{['lights-a','lights-a','lights-a','lights-b','lights-b','lights-b','lights-c','lights-c','lights-c'].map((name,index)=><span className={`light-group light-segment-${index}`} key={`${name}-${index}`}><Layer name={name} className="light-glow" /></span>)}</div></div>
    <Layer name="track" /><Layer name="platform" /><Layer name="track-lights" className="platform-lights" />
    <div className="train-layer moving-layer"><div className="train"><img src={scene('train')} alt="" /><img src={scene('train-lights')} className="train-lights" alt="" /><span className="headlight" /></div></div>
    <div className="people-layer"><img className="person person-one" src={scene('commuter')} alt="" /><img className="person person-two" src={scene('commuter')} alt="" /><img className="person person-three" src={scene('commuter')} alt="" /></div>
    <div className="grain" /><div className="day-scrim" /><div className="night-scrim" />
  </div>;
}
