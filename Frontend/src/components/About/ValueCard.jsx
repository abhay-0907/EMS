const ValueCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="bg-card p-6 rounded-xl border border-border hover:shadow-card transition-all duration-300">
      <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-primary-foreground" />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};

export default ValueCard;
