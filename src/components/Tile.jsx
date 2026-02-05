export default function Tile({ value }) {
    if (!value) return <div className="tile empty" />;

    return (
        <div className="tile">
            <img src={`/images/${value}.gif`} alt={value} />
        </div>
    );
}