import{j as e}from"./jsx-runtime-Yb_4y5hn.js";import{R as g}from"./index-BwDkhjyp.js";import{L,R as I,T as M,C as N}from"./index-CcFdeZ49.js";import{c as b}from"./index-CbrxPx-V.js";import{c as v}from"./index-D-KgF5mV.js";import{B as R}from"./Button-DP8bzax4.js";import{D as d}from"./DropdownItem-DmwCYYXo.js";import"./_commonjsHelpers-BosuxZz1.js";import"./index-BaneOEgM.js";import"./index-aS4jWOJ1.js";import"./index-BbxweRcM.js";import"./index-BC3FPLoP.js";import"./index-Dals2Yvo.js";import"./Combination-BrSlT9nN.js";import"./index-DqKkHM4u.js";import"./index-KHiJH_G9.js";import"./index-MUHkwbDv.js";import"./index-BZXTR3Oz.js";import"./index-Br30JI4Q.js";import"./index-CUpzF0nK.js";const C=b("w-full pt-0.5",{variants:{withDivider:{true:"border-b border-Stroke-stroke-divider-default pb-0.5"}}}),a=g.forwardRef(({className:i,withDivider:n,children:s,...j},S)=>e.jsx(L,{ref:S,asChild:!0,children:e.jsx("div",{className:v(C({withDivider:n}),i),...j,children:e.jsx("div",{className:"flex h-10 items-center self-stretch px-3",children:e.jsx("div",{className:"font-sans text-base font-bold text-Text-text-primary",children:s})})})}));a.displayName="DropdownLabel";a.__docgenInfo={description:"",methods:[],displayName:"DropdownLabel",composes:["VariantProps"]};const k=b("w-full pt-0.5",{variants:{withDivider:{true:"border-b border-Stroke-stroke-input-default pb-0.5"}}}),f=({children:i,withDivider:n,className:s})=>e.jsx("div",{className:v(k({withDivider:n}),s),children:e.jsx("div",{className:"flex h-10 items-center self-stretch px-3",children:e.jsx("div",{className:"font-sans text-base font-bold text-Text-text-primary",children:i})})}),Y={title:"Atoms/DropdownLabel",component:a,tags:["autodocs"]},r={name:"Docs | State: Without Divider",render:()=>e.jsx(f,{children:"Menu Header"})},t={name:"Docs | State: With Divider",render:()=>e.jsx(f,{withDivider:!0,children:"Menu Header"})},o={name:"Canvas | Interactive Demo",render:()=>e.jsx("div",{className:"p-8",children:e.jsxs(I,{children:[e.jsx(M,{asChild:!0,children:e.jsx(R,{label:"Open Interactive Menu"})}),e.jsxs(N,{className:"w-72 rounded-md border border-Stroke-stroke-input-default bg-Neutral-grey-0 p-1 shadow-Shadows/shadow200",children:[e.jsx(a,{withDivider:!0,children:"Menu Header"}),e.jsx(d,{children:"Profile"}),e.jsx(d,{children:"Billing"}),e.jsx(d,{disabled:!0,children:"Settings (Disabled)"})]})]})})};var p,c,m;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: "Docs | State: Without Divider",
  render: () => <StaticDropdownLabel>Menu Header</StaticDropdownLabel>
}`,...(m=(c=r.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var l,u,D;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: "Docs | State: With Divider",
  render: () => <StaticDropdownLabel withDivider>Menu Header</StaticDropdownLabel>
}`,...(D=(u=t.parameters)==null?void 0:u.docs)==null?void 0:D.source}}};var h,w,x;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: "Canvas | Interactive Demo",
  render: () => <div className="p-8">\r
            <RadixDropdownMenu.Root>\r
                <RadixDropdownMenu.Trigger asChild>\r
                    <Button label="Open Interactive Menu" />\r
                </RadixDropdownMenu.Trigger>\r
                <RadixDropdownMenu.Content className="w-72 rounded-md border border-Stroke-stroke-input-default bg-Neutral-grey-0 p-1 shadow-Shadows/shadow200">\r
                    <DropdownLabel withDivider>Menu Header</DropdownLabel>\r
                    <DropdownItem>Profile</DropdownItem>\r
                    <DropdownItem>Billing</DropdownItem>\r
                    <DropdownItem disabled>Settings (Disabled)</DropdownItem>\r
                </RadixDropdownMenu.Content>\r
            </RadixDropdownMenu.Root>\r
        </div>
}`,...(x=(w=o.parameters)==null?void 0:w.docs)==null?void 0:x.source}}};const Z=["WithoutDivider","WithDivider","InteractiveDemo"];export{o as InteractiveDemo,t as WithDivider,r as WithoutDivider,Z as __namedExportsOrder,Y as default};
