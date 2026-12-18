import { defineStoryblokBlocks } from "@storyblok/astro";
import Button from "./storyblok/Button.astro";
import RichText from "./storyblok/RichText.astro";

export const { StoryblokBlock, StoryblokRichText } = defineStoryblokBlocks(
  () => ({
    components: {
      rich_text: RichText,
      button: Button,
    },
  })
);
