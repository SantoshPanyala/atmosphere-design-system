import{j as e}from"./jsx-runtime-Yb_4y5hn.js";import{R as c}from"./index-BwDkhjyp.js";import{R as p,V as x,C as h,S as f,T as b}from"./index-DREk0ed0.js";import{c as u}from"./index-D-KgF5mV.js";import"./_commonjsHelpers-BosuxZz1.js";import"./index-BaneOEgM.js";import"./index-aS4jWOJ1.js";import"./index-BZXTR3Oz.js";import"./index-DqKkHM4u.js";import"./index-Dals2Yvo.js";import"./index-BdQq_4o_.js";const s=c.forwardRef(({className:r,children:t,...a},l)=>e.jsxs(p,{ref:l,className:u("relative overflow-hidden",r),...a,children:[e.jsx(x,{className:"h-full w-full rounded-[inherit]",children:t}),e.jsx(n,{}),e.jsx(h,{})]}));s.displayName=p.displayName;const n=c.forwardRef(({className:r,orientation:t="vertical",...a},l)=>e.jsx(f,{ref:l,orientation:t,className:u("flex select-none touch-none p-0.5 transition-colors",t==="vertical"&&"w-3",t==="horizontal"&&"h-3 flex-col","hover:bg-Neutral-grey-50/50",r),...a,children:e.jsx(b,{className:"relative flex-1 rounded-lg bg-scrollbar-thumb-default"})}));n.displayName=f.displayName;s.__docgenInfo={description:"",methods:[]};n.__docgenInfo={description:"",methods:[],props:{orientation:{defaultValue:{value:"'vertical'",computed:!1},required:!1}}};const I={title:"Atoms/ScrollArea",component:s,tags:["autodocs"]},g=({children:r})=>e.jsx("div",{className:"text-sm p-2 border-b border-Stroke-stroke-divider-default font-sans text-Text-text-primary",children:r}),o={name:"Interactive Scroll Area",render:r=>e.jsx(s,{className:"h-52 w-48 rounded-md border border-Stroke-stroke-input-default bg-Neutral-grey-0",...r,children:e.jsxs("div",{className:"p-2",children:[e.jsx("h4",{className:"mb-2 text-sm font-bold font-heading text-Text-text-primary",children:"Scrollable List"}),Array.from({length:30}).map((t,a)=>e.jsxs(g,{children:["List Item ",a+1]},a))]})})};var d,m,i;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Interactive Scroll Area',
  render: args => <ScrollArea className="h-52 w-48 rounded-md border border-Stroke-stroke-input-default bg-Neutral-grey-0" {...args}>\r
            <div className="p-2">\r
                <h4 className="mb-2 text-sm font-bold font-heading text-Text-text-primary">\r
                    Scrollable List\r
                </h4>\r
                {Array.from({
        length: 30
      }).map((_, i) => <Tag key={i}>List Item {i + 1}</Tag>)}\r
            </div>\r
        </ScrollArea>
}`,...(i=(m=o.parameters)==null?void 0:m.docs)==null?void 0:i.source}}};const L=["Default"];export{o as Default,L as __namedExportsOrder,I as default};
