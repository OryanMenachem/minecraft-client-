export function Header() {
  return <header></header>;
}

export function MainTitle({ title }: { title: string }) {
  return <h1 className="main-title">{title}</h1>;
}

export function Div({ className }: { className: string }) {
  return <div className={className}></div>;
}

// export function Button({  }: { }) {
//   return <button onClick={}></button>;
// }

export function Footer({ footerTitle }: { footerTitle: string }) {
  return <footer>{footerTitle}</footer>;
}
