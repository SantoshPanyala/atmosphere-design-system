import{j as h}from"./jsx-runtime-Yb_4y5hn.js";import{B as a}from"./Button-DP8bzax4.js";import{c as I}from"./createReactComponent-CkLqyp8j.js";import{I as w}from"./IconSettings-DIOjNNqg.js";import"./index-BwDkhjyp.js";import"./_commonjsHelpers-BosuxZz1.js";import"./index-CbrxPx-V.js";import"./index-D-KgF5mV.js";/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["path",{d:"M5 12l14 0",key:"svg-0"}],["path",{d:"M13 18l6 -6",key:"svg-1"}],["path",{d:"M13 6l6 6",key:"svg-2"}]],b=I("outline","arrow-right","ArrowRight",y);/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=[["path",{d:"M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z",key:"svg-0"}]],T=I("outline","star","Star",v),R={title:"Components/Button",component:a,tags:["autodocs"],argTypes:{variant:{control:{type:"select"},options:["primary","secondary","secondary-brand","tertiary","link","error","success","warning","wireframe"]},size:{control:{type:"radio"},options:["sm","md","lg"]},shape:{control:{type:"radio"},options:["default","rounded"]},label:{control:"text"},disabled:{control:"boolean"},showLeadingIcon:{control:"boolean",name:"Show Leading Icon",description:"Toggles visibility of the leading icon for demo purposes."},showTrailingIcon:{control:"boolean",name:"Show Trailing Icon",description:"Toggles visibility of the trailing icon for demo purposes."}}},n={args:{variant:"primary",size:"md",shape:"default",label:"Button",disabled:!1,showLeadingIcon:!0,showTrailingIcon:!0},render:({showLeadingIcon:r,showTrailingIcon:t,...f})=>h.jsx(a,{...f,leadingIcon:r?T:void 0,trailingIcon:t?b:void 0})},e={args:{variant:"secondary",size:"md",shape:"default",label:"",showLeadingIcon:!0},render:({showLeadingIcon:r,...t})=>h.jsx(a,{...t,leadingIcon:r?w:void 0})},o={args:{variant:"wireframe",size:"md",shape:"default"}};var s,i,c;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    size: 'md',
    shape: 'default',
    label: 'Button',
    disabled: false,
    showLeadingIcon: true,
    showTrailingIcon: true
  },
  // THE FIX: We destructure the args to separate the button's real props
  // from our story-specific controls before rendering.
  render: ({
    showLeadingIcon,
    showTrailingIcon,
    ...buttonProps
  }) => {
    return <Button {...buttonProps} leadingIcon={showLeadingIcon ? IconStar : undefined} trailingIcon={showTrailingIcon ? IconArrowRight : undefined} />;
  }
}`,...(c=(i=n.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var d,l,p;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    size: 'md',
    shape: 'default',
    label: '',
    showLeadingIcon: true
  },
  // THE FIX: Applying the same destructuring pattern here.
  render: ({
    showLeadingIcon,
    ...buttonProps
  }) => {
    return <Button {...buttonProps} leadingIcon={showLeadingIcon ? IconSettings : undefined} />;
  }
}`,...(p=(l=e.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};var g,u,m;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    variant: 'wireframe',
    size: 'md',
    shape: 'default'
  }
}`,...(m=(u=o.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};const j=["Playground","IconOnly","Wireframe"];export{e as IconOnly,n as Playground,o as Wireframe,j as __namedExportsOrder,R as default};
