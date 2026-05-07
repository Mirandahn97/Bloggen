import { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { colors } from '@mui/material';


function LinkTab(props) {
  return (
    <Tab
      component="a"
      onClick={(event) => {
        // Routing libraries handle this, you can remove the onClick handle when using them.
        if (samePageLinkNavigation(event)) {
          event.preventDefault();
        }
      }}
      aria-current={props.selected && 'page'}
      {...props}
    />
  );
}


export function Scroll({ data }) {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  console.log(data);


  return (
    <div>
      <Tabs value={value} onChange={handleChange}>
        <LinkTab href={"#" + data[0].overskrift} label="Axlolt" 
          sx={{
            color: 'black'
          }} />
        <LinkTab href={"#" + data[1].overskrift} label="Pony"
          sx={{
            color: 'black'
          }} />
        <LinkTab href={"#" + data[2].overskrift} label="Odette" sx={{
          color: 'black'
        }} />
        <LinkTab href={"#" + data[3].overskrift} label="Simon" sx={{
          color: 'black'
        }} />
        <LinkTab href={"#" + data[4].overskrift} label="Loui" sx={{
          color: 'black'
        }} />
      </Tabs>
    </div>
  );
}