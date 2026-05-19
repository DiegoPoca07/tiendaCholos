import skate from "../../images/skater.png";
import logo from "../../images/logo.jpg";

const RecoveryLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center font-poppins bg-white">
      <div className="w-full md:w-1/2 flex items-center justify-center p-6">
        <div className="max-w-md w-full space-y-6">
          <h2 className="text-3xl font-semibold text-gray-800">{title}</h2>
          {subtitle ? (
            <p className="text-sm text-gray-500 mb-4">{subtitle}</p>
          ) : null}
          {children}
        </div>
      </div>

      <div className="hidden md:block md:w-1/2 relative">
        <img src={skate} alt="Skater" className="w-full h-screen object-cover" />
        <img src={logo} alt="Logo Cholos" className="absolute top-4 right-4 w-16 h-16" />
      </div>
    </div>
  );
};

export default RecoveryLayout;
