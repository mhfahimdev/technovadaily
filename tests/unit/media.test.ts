import {expect,it} from "vitest";
import {external,frame} from "@/lib/media";

it("rejects unsafe links and crops around the focal point",()=>{
  expect(external("javascript:alert(1)")).toBeUndefined();
  expect(external("https://user@example.invalid")).toBeUndefined();
  expect(frame({_type:"imageWithAlt",url:"https://cdn.sanity.io/images/test/a.jpg",alt:"Test",width:1600,height:1200,hotspot:{x:.5,y:1}})?.src).toContain("rect=0,300,1600,900");
});
